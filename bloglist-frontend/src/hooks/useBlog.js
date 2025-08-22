import { useContext } from "react"
import BlogContext from "../context/BlogContext"

export const useBlog = () => {
  const context = useContext(BlogContext)
  if (!context) throw new Error('useBlogs must be used within BlogContextProvider')

  return context
}
