import { Request, Response } from "express";
import { SessionInterface } from "../middleware/user.middleware.js";
import TutorModel from "../modal/tutor.model.js";
import BookingModel from "../modal/booking.model.js";
import ReviewModel from "../modal/review.model.js";
import UserModel from "../modal/user.model.js";

export const tutor = async (req: Request, res: Response) => {
  try {
    const sessionRequest = req as SessionInterface;
    const { subject, experience, availableSlots, price, language } = req.body;
    const userId = sessionRequest.session.id;

    const exitsProfile = await TutorModel.findOne({ userId });

    if (exitsProfile)
      return res.status(400).json({ message: "Profile Already Exists!" });

    const newProfile = await TutorModel.create({
      userId,
      subject,
      experience,
      availableSlots,
      price,
      language,
    });

    return res.json({
      message: "Profile created succesFully!",
      profile: newProfile,
    });
  } catch (err) {
    console.log(err);
  }
};

export const getAllTeachers = async (req: Request, res: Response) => {
  try {
    const teachers = await TutorModel.find().populate(
      "userId",
      "fullname email mobile"
    );

    return res.json({ 
        count: teachers.length, 
        data: teachers
     });
  } catch (err) {
    console.log(err);
  }
};

export const SearchTeachers = async (req: Request, res: Response) => {
  try {
      const {subject} = req.query

      if(!subject)
          return res.status(404).json({message: "Please provide a subject to Search."})

      const filterTeachers = await TutorModel.find({
           subject: {$regex : String(subject), $options: "i"}
      }).populate("userId","fullname email mobile")

    return res.json({ 
        count: filterTeachers.length,
        data: filterTeachers
     });
  } catch (err) {
    console.log(err);
  }
};

export const getTeacherBooking = async (req: Request, res: Response) => {
  try {

    const sessionReq = req as SessionInterface
    const teacherUserId = sessionReq.session.id

    const teacherProfile = await TutorModel.findOne({userId: teacherUserId})

    if(!teacherProfile)
       return res.status(404).json({message: 'Teacher Profile not found'})

    const bookings = await BookingModel.find({teacherProfileId: teacherProfile._id})
        .populate("studentId","fullname email mobile")
        .sort({createdAt: -1})

    return res.json({ 
        count: bookings.length,
        data: bookings
     });
  } catch (err) {
    console.log(err);
  }
};

export const udpateBookingStatus = async (req: Request, res: Response) => {
  try {
      const sessionReq = req as SessionInterface
      const {id} = req.params
      const {status} = req.body
      const teacherUserId = sessionReq.session.id

      if(!["approved","cancelled"].includes(status))
            return res.status(400).json({message: 'Invalid Status Value'})

      const booking = await BookingModel.findById(id)

      if(!booking)
          return  res.status(404).json({message: 'Booking Request not found'})

      const teacherProfile = await TutorModel.findOne({userId: teacherUserId})
         if(!teacherProfile || booking.teacherProfileId.toString() !== teacherProfile._id.toString())
          return res.status(403).json({message: 'Access Denied: You cannot update this booking.'})

         booking.status = status 
         await booking.save()
        
    return res.json({ 
        message: `Booking request ${status} successfully!`,
        booking
     });
  } catch (err) {
    console.log(err);
  }
};
 
export const getStudentBookings = async (req: Request, res: Response) => {
  try {
    const sessionReq = req as SessionInterface
    const studentUserId = sessionReq.session.id

    const bookings = await BookingModel.find({studentId: studentUserId})
    .populate({
       path: "teacherProfileId",
       populate: {
        path: "userId",
        select: "fullname email mobile"
       }
    })
    .sort({createdAt: -1})

    return res.json({ 
        count: bookings.length,
        data: bookings
     });
  } catch (err) {
    console.log(err);
  }
};

export const addReview = async (req: Request, res: Response) => {
  try {
     const sessionReq = req as SessionInterface
     const {teacherProfileId,rating,reviewText} = req.body
     const studentId = sessionReq.session.id

     if(rating < 1 || rating > 5)
         return res.status(400).json({message: "Rating must be between 1 to 5."})

     const newReview = await ReviewModel.create({
      studentId,
      teacherProfileId,
      rating,
      reviewText
     })

    return res.json({ 
        message: 'Review added successfully!',
        review: newReview
     });
  } catch (err) {
    console.log(err);
  }
};

export const getTeacherReviews = async (req: Request, res: Response) => {
  try {
    const {teacherProfileId} = req.params

    const reviews = await ReviewModel.find({teacherProfileId})
    .populate("studentId","fullname")
    .sort({createdAt: -1})

    return res.json({ 
        count: reviews.length,
        data: reviews
     });
  } catch (err) {
    console.log(err);
  }
};

export const getTeacherAnalytics = async (req: Request, res: Response) => {
  try {
    const sessionReq = req as SessionInterface
    const teacherUserId = sessionReq.session.id
    const teacherProfile = await TutorModel.findOne({userId: teacherUserId})

    if(!teacherProfile)
      return res.status(404).json({message: "Teacher Profile not found."})

    const profileId = teacherProfile._id

    const [allBookings,allReviews] = await Promise.all([
          BookingModel.find({teacherProfileId:profileId}),
          ReviewModel.find({teacherProfileId:profileId}),
    ])

    const totalBookings = allBookings.length
    const pendingBookings = allBookings.filter(b => b.status === "pending").length
    const approvedBookings = allBookings.filter(b => b.status === "approved").length
    const cancelledBookings = allBookings.filter(b => b.status === "cancelled").length

    const totalReviews = allReviews.length
    let averageRating = 0

    if(totalReviews > 0){
        const sumOfRatings = allReviews.reduce((sum,review)=> sum + review.rating,0)
        averageRating = Number((sumOfRatings/totalReviews).toFixed(1))
    }

    return res.json({ 
        analytics: {
          bookings: {
              total: totalBookings,
              pending: pendingBookings,
              approved: approvedBookings,
              cancelled: cancelledBookings
          },
           reviews: {
            totalReviews,
            averageRating
           }
        }
     });
  } catch (err) {
    console.log(err);
  }
};

export const getFilteredTeachers = async (req: Request, res: Response) => {
  try {
    const {subject,maxFees,minExperience,slot} = req.query
    let queryCondition:any = {}

    if(subject)
      queryCondition.subject = {$regex: String(subject), $options: "i"}

    if(maxFees)
      queryCondition.price = {$lte: Number(maxFees)}

    if(minExperience)
      queryCondition.experience = {$gte: Number(minExperience)}

    if(slot)
      queryCondition.availabelSlots = String(slot)

    const teachers = await TutorModel.find(queryCondition)
    .populate("userId","fullname email mobile")
       

    return res.json({ 
         count: teachers.length,
         data: teachers
     });
  } catch (err) {
    console.log(err);
  }
};

export const updateTeacherProfile = async (req: Request, res: Response) => {
  try {
    const sessionReq = req as SessionInterface
    const teacherUserId = sessionReq.session.id
    const {subject,experience,price,availableSlots,language} = req.body

    const updateProfile = await TutorModel.findOneAndUpdate(
      {userId: teacherUserId},
      {
        $set: {
          subject,
          experience,
          price,
          availableSlots,
          language
        }
      },{new: true, runValidators: true}
    )

    if(!updateProfile)
       return res.status(404).json({message: "Teacher not found.Please create one first"})

    return res.json({ 
         message: 'Teacher Profile updated Successfully!',
         profile: updateProfile
     });
  } catch (err) {
    console.log(err);
  }
};

export const getAdminStats = async (req: Request, res: Response) => {
  try {
    const [totalUsers, totalProfiles, totalBookings] = await Promise.all([
      UserModel.countDocuments(),
      TutorModel.countDocuments(),
      BookingModel.countDocuments(),
    ]);

    // Teachers with rating & reviews
    const teachers = await TutorModel.aggregate([
      {
        $lookup: {
          from: "reviews",                    // ReviewModel chi collection name
          localField: "_id",
          foreignField: "teacherProfileId",
          as: "reviews"
        }
      },
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "userId"
        }
      },
      { $unwind: "$userId" },
      {
        $addFields: {
          reviewsCount: { $size: "$reviews" },
          averageRating: {
            $cond: {
              if: { $gt: [{ $size: "$reviews" }, 0] },
              then: {
                $round: [{ $avg: "$reviews.rating" }, 1]
              },
              else: 0
            }
          }
        }
      },
      {
        $project: {
          _id: 1,
          subject: 1,
          experience: 1,
          price: 1,
          availableSlots: 1,
          language: 1,
          "userId.fullname": 1,
          "userId.email": 1,
          "userId.mobile": 1,
          reviewsCount: 1,
          averageRating: 1
        }
      }
    ]);

    return res.json({ 
      stats: {
        totalUsers,
        totalProfiles,
        totalBookings
      },
      teachers
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const adminDeleteTeacherProfile = async (req: Request, res: Response) => {
  try {
      const {id} = req.params
      const deletedProfile = await TutorModel.findByIdAndDelete(id)

      if(!deletedProfile)
        return res.status(404).json({message: "Teacher profile not found"})

      await BookingModel.deleteMany({teacherProfileId: id})
    return res.json({ 
        message: "Teacher Profile and associated deleted successfully!"
     });
  } catch (err) {
    console.log(err);
  }
};

export const getTeacherProfile = async (req: Request, res: Response) => {
  try {
    const sessionReq = req as SessionInterface
    const teacherUserId = sessionReq.session.id
    console.log(teacherUserId)

    const profile = await TutorModel.findOne({
          userId: teacherUserId
    })

     if (!profile) {
      return res.status(404).json({
        message: "Profile not found"
      });
    }
    return res.json({ 
        success: true,
        profile
     });
  } catch (err) {
    console.log(err);
  }
};






