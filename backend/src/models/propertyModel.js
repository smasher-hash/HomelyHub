import slugify from 'slugify';
import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema({
  propertyName:{
     type:String,
        required:[true, "Please enter property name"]
  },
  description:{
        type:String,
        required:[true, "Please enter property description"]
  },
  
  extraInfo:{
    type:String,
    default:"No extra information provided"
  },
  propertyType:{
    type:String,
    enum:["House","Flat","Guest House","Hotel"],
    default:"House"
  },
  roomType:{
    type:String,
    enum:["Anytype","Room", "Entire Home"],
  },
  maximumGuest:{
    type:Number,
    required:[true, "Please enter maximum guest capacity"]
  },

  amenities:[
    {
        name:{
            type:String,
            required:true,
            enum:["WiFi", "Parking", "Gym", "Swimming Pool","Kitchen","AC","Washing Machine","TV","Iron","Hair Dryer","Fire Extinguisher","First Aid Kit"]
        },
        icon:{
            type:String,
            required:true
        }
    }
  ],

  images:{
    type:[
        {
            public_id:{
                type:String
            },
            url:{
                type:String,
                required:true
            }
        }
        ],
        validate:{
            validator:function(val){
                return arr.length >=6;
            },
            message:"It must contain atleast 6 images"
        }
       },
       pricePerNight:{
              type:Number,
              required:[true, "Please enter price per night"],
              default:500
    
    },
    address:{
        area:String,
        city:String,
        state:String,
        pincode:Number
    },

    currentBookings:[
         {
            bookingId:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"Booking"
            },
            fromDate:{
                type:Date
            },
            toDate:{
                type:Date
            }
         }

    ],

    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },

    slug:String,
    checkInTime:{type:String,default:"11:00 AM"},
    checkOutTime:{type:String,default:"10:00 AM"}    
});


propertySchema.pre("save", function(next){
    this.slug = slugify(this.propertyName, { lower: true });
    next();
});

propertySchema.pre("save", function(next){
    this.address.city=this.address.city.toLowerCase().replaceAll(" ","")
    next();
});

// const Property = mongoose.model("Property", propertySchema);

const Property = mongoose.model.Property || mongoose.model("Property", propertySchema);

export {Property };