/**
 * Certifications and education.
 * Only add a `verifyUrl` if you have a real, public verification link.
 */

export type Certification = {
  name: string
  /** Leave empty if the issuer is not stated on your CV. */
  issuer?: string
  verifyUrl?: string
}

export const certifications: Certification[] = [
  { name: 'Microsoft Certified: Azure Fundamentals', issuer: 'Microsoft' },
  { name: 'Introduction to Containers, Kubernetes & OpenShift', issuer: 'IBM' },
  { name: 'Microservices Architecture and Implementation on .NET 5' },
  { name: 'C# (Basic)', issuer: 'HackerRank' },
  { name: 'SQL (Basic)', issuer: 'HackerRank' },
]

export type Education = {
  qualification: string
  field?: string
  institution: string
  location?: string
  period: string
  score: string
}

export const education: Education[] = [
  {
    qualification: 'B.Tech',
    field: 'Electrical and Electronics Engineering',
    institution: 'National Institute of Technology, Puducherry',
    period: '2018 – 2022',
    score: 'CGPA: 6.99/10',
  },
  {
    qualification: 'Intermediate (Class XII)',
    institution: 'Sri Chaitanya Junior College',
    location: 'Andhra Pradesh',
    period: '2018',
    score: '96.5%',
  },
  {
    qualification: 'SSC (Class X)',
    institution: 'St. Auxilium School',
    location: 'Andhra Pradesh',
    period: '2016',
    score: 'CGPA: 9.8/10',
  },
]
