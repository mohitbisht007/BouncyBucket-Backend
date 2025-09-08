import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    images: [
      {
        type: String, // multiple images
      },
    ],

    price: {
      type: Number,
      required: true,
    },

    oldPrice: {
      type: Number,
    },

    stock: {
      type: Number,
      required: true,
      default: 0,
    },

    // 🔥 SALE SYSTEM
    onSale: {
      type: Boolean,
      default: false,
    },

    discountPercent: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },

    saleStartDate: {
      type: Date,
    },

    saleEndDate: {
      type: Date,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
    },

    brand: {
      type: String,
    },

    ageGroup: {
      type: String, // e.g., "3-5 years", "6-10 years"
    },

    ratings: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        rating: { type: Number, min: 1, max: 5 },
        comment: String,
        image: String
      },
    ],

    avgRating: {
      type: Number,
      default: 0,
    },

    tags: [String], // "educational", "new", "bestseller"

    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export const Product = mongoose.model("Product", productSchema);
