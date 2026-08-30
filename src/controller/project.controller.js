const Project = require("../model/projects.model");

const projectWork = async (req, res, next) => {
    try {
        const newProject = await Project.create(req.body)

        res.status(201).json({
            message:  `Project created successfully`,
            project: newProject,
        });


    } catch (error) {
        next(error)

    }
}

const getAllProject = async (req, res, next) => {
    const {
        limit = 10,
        page = 1,
        sort = "-createdAt"
    } = req.query;

    const skip = (Number(page) - 1) * Number(limit);

    try {
        const getAll = await Project.find({})
            .sort(sort)
            .skip(skip)
            .limit(Number(limit));

        
        return res.status(200).json({
            message: `Projects displayed`,
            project: getAll
        })

    } catch(error){
        next(error)
    }
}

const getOneProject = async (req, res, next) => {
    try {
        const findOneProject = await Project.findById(req.params.id);

        if(!findOneProject){
            return res.status(404).json({
                message: `Project not found`,

            })
        }

        return res.status(200).json({
            message: `Project displayed successfully`,
            project: findOneProject
        });

        
    } catch (error) {
        next(error)
        
    }
}

const updateProjectWork = async (req, res, next) => {
    try {
        const updateProject = await Project.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        )

        if(!updateProject) {
            return res.status(404).json({
                message: `Project does not exist`
            });
        }

        return res.status(200).json({
            message: `Project updated successfully`,
            project: updateProject
        })
        
    } catch (error) {
        next(error);
        
    }
}

const deleteProject = async(req, res, next) => {
    try {
        const deletedProject = await Project.findByIdAndDelete(req.params.id);

        if(!deletedProject) {
            return res.status(404).json({
                message: `Project does not exist`
            });
        };

        return res.status(200).json({
            message: `Project deleted successfully`,
            project: deletedProject
        })
        
    } catch (error) {
        next(error);
        
    }

}

module.exports = {
    projectWork,
    getAllProject,
    getOneProject,
    updateProjectWork,
    deleteProject
}