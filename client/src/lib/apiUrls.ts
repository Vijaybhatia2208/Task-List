const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000"


const apiUrls = {
  SIGNUP: `${BASE_URL}/api/signup`,
  SIGNIN: `${BASE_URL}/api/signin`,
  TODOS: `${BASE_URL}/api/todos`,
}

export default apiUrls;