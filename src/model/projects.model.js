const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    description: {
        type: String,
        trim: true,
        required: true,
    },

    image: {
        type: String,
        default: ""
    },

    technologies: {
        type: [String],
        required: true
    },

    githubUrl: {
        type: String,
        default: ""
    },

    liveUrl: {
        type: String,
        default: "",
    },

    featured: {
        type: Boolean,
        default: false
    },

    category: {
        type: String,
        enum: [
            "fullstack",
            "frontend",
            "backend",
            "api"
        ],
        default: "backend"
    }

},
{
    timestamps: true
}
);

const modelProject = mongoose.model("Project", projectSchema);

module.exports = modelProject;
