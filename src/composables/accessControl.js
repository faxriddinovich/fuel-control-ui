export const checkOrg = (isOrgRequired = false) => {
  const organizations = JSON.parse(localStorage.getItem('organizations'))
  return !(isOrgRequired && organizations?.length === 0)
}

export const checkRole = (authorize = []) => {
  const user = JSON.parse(localStorage.getItem('user'))
  return user && (user.role === 'SUPER_ADMIN' || authorize?.includes(user.role))
}
