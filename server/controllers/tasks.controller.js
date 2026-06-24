import Task from "../models/tasks.model.js";

export const createTask = async (req, res) => {
    try {
        const { title, description, priority, dueDate } = req.body;

        if (!title) {
            return res.status(400).json({
                success: false,
                message: "Title for the task not found",
            });
        }

        if (!description) {
            return res.status(400).json({
                success: false,
                message: "Description for the task not found",
            });
        }

        if (!priority) {
            return res.status(400).json({
                success: false,
                message: "Priority for the task not found",
            });
        }

        const task = await Task.create({
            title,
            description,
            priority,
            dueDate,
            user: req.user._id,
        });

        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            task,
        });
    } catch (error) {
        console.error("Create Task Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};


export const getTasks = async (req, res) => {
    try {
        const { status } = req.query;
        const taskFilters = [];

        if (status === "completed") {
            taskFilters.push({ completed: true });
        } else if (status === "pending") {
            taskFilters.push({ completed: false });
        }

        const [result] = await Task.aggregate([
            {
                $match: {
                    user: req.user._id,
                },
            },
            {
                $facet: {
                    tasks: [
                        ...taskFilters.map((filter) => ({ $match: filter })),
                        {
                            $sort: {
                                completed: 1,
                                dueDate: 1,
                                createdAt: -1,
                            },
                        },
                    ],
                    stats: [
                        {
                            $group: {
                                _id: null,
                                total: { $sum: 1 },
                                completed: {
                                    $sum: {
                                        $cond: [{ $eq: ["$completed", true] }, 1, 0],
                                    },
                                },
                                pending: {
                                    $sum: {
                                        $cond: [{ $eq: ["$completed", false] }, 1, 0],
                                    },
                                },
                                highPriority: {
                                    $sum: {
                                        $cond: [
                                            {
                                                $and: [
                                                    { $eq: ["$completed", false] },
                                                    { $eq: ["$priority", "high"] },
                                                ],
                                            },
                                            1,
                                            0,
                                        ],
                                    },
                                },
                            },
                        },
                    ],
                },
            },
        ]);

        const status_tasks = result?.tasks || [];
        const stats = result?.stats?.[0] || {
            total: 0,
            completed: 0,
            pending: 0,
            highPriority: 0,
        };

        return res.status(200).json({
            success: true,
            message: "Tasks fetched successfully",
            status_tasks,
            stats: {
                ...stats,
                progress: stats.total ? Math.round((stats.completed / stats.total) * 100) : 0,
            },
        });
    } catch (error) {
        console.log("Get Tasks Error", error)
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

export const markTaskAsComplete = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(401).json({
                success: false,
                message: "Cannot complete Task"
            })
        }
        const task = await Task.findOneAndUpdate({
            _id: id,
            user: req.user._id,
        }, {
            completed: true
        }, { new: true })
        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            })
        }
        return res.status(201).json({
            success: true,
            message: "Updated Task successfully",
            task,
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            status: false,
            message: "Internal Server Error"
        })
    }
}

export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params
        if (!id) {
            return res.status(401).json({
                success: false,
                message: "Cannot Delete Task"
            })
        }

        const task = await Task.findOneAndDelete({
            _id: id,
            user: req.user._id,
        })
        if (!task) {
            return res.json({
                success: false,
                message: "Task not Found"
            })
        }
        return res.status(201).json({
            success: true,
            message: "Deleted Task Successfully"
        })

    } catch (error) {
        console.log("Delete task Error: ", error)
        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}


export const getTaskById = async (req, res) => {
    try {
        const { id } = req.query;
        if (!id) {
            return res.status(401).json({
                success: false,
                message: "Id Not Found to fetch tasks"
            })
        }
        const task = await Task.findOne({
            _id: id,
            user: req.user._id,
        }).lean();
        if (!task) {
            return res.status(400).json({
                message: "Task Not Found",
                success: false
            })
        }
        return res.status(200).json({
            success: true,
            message: "Task Fetched Successfully",
            task
        })
    } catch (error) {
        console.log("Get Task By ID Controller Error: ", error);
        return res.status(500).json({
            message: "Internal Server Error",
            success: false
        })
    }
}


export const updateTask = async (req, res) => {
    try {
        const { id, title, description, priority, dueDate } = req.body;
        const updatedTask = await Task.findOneAndUpdate({
            _id: id,
            user: req.user._id,
        }, {
            title: title,
            description: description,
            priority: priority,
            dueDate: dueDate
        }, {
            new: true
        })
        if (!updatedTask) {
            return res.status(401).json({
                success: false,
                message: "Couldn't update task"
            })
        }

        return res.status(200).json({
            success: true,
            message: "updated task successfully",
            updatedTask
        });
    } catch (error) {
        console.log("Update Task Controller Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};
