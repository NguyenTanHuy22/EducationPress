const API_URL =
  'https://mindx-mockup-server.vercel.app/api/resources/education_api?apiKey=69dba9f3caa19d50f8e85b02'

/** Lấy bản ghi đầy đủ: { data, auth, endpoints, ... } */
export async function fetchEducationApiRecord() {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error(`API lỗi ${response.status}`)
  }

  const jsonData = await response.json()
  const record = jsonData?.data?.data?.[0]

  if (!record?.data) {
    throw new Error('API không có dữ liệu')
  }

  return record
}

/** Payload chính: courses, categories, students, ... */
export async function getAlldata() {
  const record = await fetchEducationApiRecord()
  return record.data
}