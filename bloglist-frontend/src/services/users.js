import axios from 'axios'
const baseUrl = '/api/users'

const getAll = async () => {
  const response = await axios.get(baseUrl)
  return response.data
}

const create = async (credential) => {
  const response = await axios.post(baseUrl, credential)
  return response.data
}

const update = async (updatedUser) => {
  const response = await axios.put(`${baseUrl}/${updatedUser.id}`, updatedUser)
  return response.data
}

const remove = async (id) => {
  const response = await axios.delete(`${baseUrl}/${id}`)
  return response.data
}

export default { getAll, create, update, remove }
