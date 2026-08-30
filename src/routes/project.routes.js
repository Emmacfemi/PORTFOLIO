const express = require("express");

const {
    postValidation,
    updateValidation
} = require("../validation/project.validation");

const {
    projectWork,
    getAllProject,
    getOneProject,
    updateProjectWork,
    deleteProject
} = require("../controller/project.controller");

const projectRouter = express.Router();


projectRouter.post("/", postValidation, projectWork);

projectRouter.get("/", getAllProject);

projectRouter.get("/:id", getOneProject);

projectRouter.put("/:id", updateValidation, updateProjectWork);

projectRouter.delete("/:id", deleteProject)


module.exports = projectRouter;