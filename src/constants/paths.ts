export const paths = {
  root: "/",
  funds: {
    root: "/funds",
    id: (id: string) => `/funds/${id}`,
  },
  managementCompanies: {
    root: "/management-companies",
    id: (id: string) => `/management-companies/${id}`,
  },
  news: {
    root: "/news",
    id: (id: string) => `/news/${id}`,
  },
  faq: {
    root: "/faq",
  },
  education: {
    root: "/education",
  },
  contacts: {
    root: "/contacts",
  },
} as const;
