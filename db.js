import mongoose from 'mongoose';
const {Schema, model, ObjectId} = mongoose


const User  = new Schema({
  email: String,
  password: String,
  username: String,
})

const Todo = new Schema({
  userId: ObjectId,
  title: String,
  done: Boolean,
  description: String,
  created_at: {type: Date, default: Date.now()},
  due_date: Date || null,
});

const UserModel = model('users', User);
const TodoModel = model('todos', Todo);

export {UserModel, TodoModel};

