import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  userName: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  avatar: {
    type: String,
    required: true,
    default:
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALoAAACUCAMAAAATdsOFAAAARVBMVEX6+vqPj4////+JiYm0tLSMjIyGhob39/eTk5Ps7Ozy8vKdnZ3v7++ZmZnp6emtra2kpKTFxcXU1NTe3t6/v7/Ozs6AgICWdG+kAAAD7UlEQVR4nO2c2ZKrIBBAY0MrbiCi/v+nXjSZTO7MuEAitFWct6mah5OupmVpuN0SiUQikUgkEolEIpFYBeBWVE1paapi/usiABSy11zVrRBtrbju5UXsodSqxZwhZhZElmOtxoa+OzRKIFusv0GWCV7QlodSTT+0n/oTr2LrrQOFtvFdJRcj1ciDVPlKyB+BzznNlAdTb4T8EfhaEnQHk22G/A4Thpw79Gvj80fSMGruYLbT/MUdaeUMSHHQ3OZMW1FyL7rdEfrirgipw+BgbnNGk3EHczxdFvWWTLoX3CnotrwPsZUf2OriZm7jXtIIO3RO6bKEnZNQh3JyNc+yqYitPQOumb6EnUaREe7mWVYTUAfjnOkLTWxxq669zLGPH3ZQXlFHAjWmcC+NizqBiUxZ+6l30RfZIFs/9bqMrm68aqNVl5dVjz97vLR666se2fzKw9S/OBKYO/p+kmJ7z3NeP/Uh9iidp19+6hSmX9JPPfo8wAI+1RG7+EF33j+6MxHIF6teeSyr89jWd8Blw/FhTmChMQPSfQuJwiBd4I7uuY5t/IXrPMbOX2jky4zbZwlHOuZu244UVtQvFMdThlHY+HoBpDhYIVlL7djXLvQOubP4C7tfHHOnaH6sRGJH6uDxCdwUbsqzjJPtRoKxXj+0RtaRmC6uAI3OViYFkxhpJssTKIb8d6MDTqgJ7ADsAWCUmNvVcGFuXxPckE3y/wEojOaqW1Bcm4v0Ct6Be5PmvUHzQt6JRIII8CEiqJf9wN9m6ENva0DVd9OUs7fJp1yZkJ2+9lP/s8/bH8ZUuOUH9EcXogflgy2dQG6vKNzBLMx8GCq/M7tN9zrMlHj4uHmgrk2QfqeNO+pdgGNU6D86RJ/uAXrDnVtJjxFi39qz62gPxs8fqNUZqT5v/4ZQP8M8qe+pXzhhzhmmAdQvXGHOqushLhJo5wPeQ+oBPkkXngj4dgfumAe5V9icMU5DFBiLT//LHmFuWZ2RMSgCrU4/nzGhzt5PqDF5sC2BT6+rw92FBOnR7bXFFG73DoaPflHzkP0xTldj9wgx8/rmkzsa2IXtMvG9A/aHeaiS/u0uj15h3zFn4Y/fXS6xr8PqGI0DUKp3xypipEc0oNLvJQ3DiE+XSPHGx2lqY17cBBiF3zkBougjNw9ANdRb79n8DcNax3/mBqAZFbokPeaZotKRBJXR7XTMHvOp1jJ+xJ/ArZCDtd88kpzf0bLe5fzvtLCDzgxdK+bmqa/uqUcP1fyLhGjVYMj29VixojTjwNXSPVVb7j1UXI+mpN+PdG9ZmF+4k5b5lbtbrDYGb6I1XiQSiUQikUgkEolE4lr8A3KiM41HVvziAAAAAElFTkSuQmCC",
  },
});

const userModel = mongoose.models.user || mongoose.model("user", userSchema);

export default userModel