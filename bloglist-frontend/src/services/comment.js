import axios from 'axios'
const baseUrl = '/api/blogs'
const extensionUrl = '/comments'

let token

const setToken = (credential) => {
  token = `Bearer ${credential}`
}

const addComment = async (id, message) => {
  const config = {
    headers: {
      Authorization: token,
    },
  };
  const response = await axios.post(`${baseUrl}/${id}${extensionUrl}`, message, config)
  return response.data
}

export default { setToken, addComment }
