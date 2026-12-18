import * as mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
    {
        userId: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true},
        title: {type: String, required: true},
        description: {type: String, default: ""},
        completed: {type: Boolean, default: false},
        priority: {type: String, enum: ["low", "medium", "high"], default: "medium"},
        dueDate: {type: String, default: ""},
        category: {type: String, default: ""},
    },
    {timestamps: true},
);

const Todo = mongoose.models.Todo || mongoose.model("Todo", todoSchema);

export default Todo;
