import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    tasks: [],
}

let todoId = 0;

const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {
        addTasks: (state, action) => {
            state.tasks.push({ id: todoId++, text: action.payload })
        },
        deleteTasks:(state,action)=>{
            state.tasks= state.tasks.filter((task)=>task.id !== action.payload)
        },
    }
})


export const {addTasks,deleteTasks} = todoSlice.actions;
export default todoSlice.reducer;