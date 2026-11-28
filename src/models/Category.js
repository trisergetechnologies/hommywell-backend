import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      maxlength: 80
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true
    },

    description: {
      type: String,
      default: ""
    },

    /** Short label on storefront tiles (e.g. "Winter Comfort") */
    tagline: {
      type: String,
      default: "",
      maxlength: 60,
    },

    /** Homepage / category card image */
    image: {
      type: String,
      default: "",
    },

    imageFileId: {
      type: String,
      default: "",
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

const Category = mongoose.model("Category", categorySchema);
export default Category;
