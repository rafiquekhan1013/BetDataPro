import { storageService } from "../services/storage.service"

export const useAuth = () => {
  // need to implemnt auth system with local storage
  const accessToken = storageService.getAccessToken() ? true : false
  const baSlug = storageService.getBaSlug() ? storageService.getBaSlug() : undefined
  return { isAuthenticated: accessToken,baSlug}
}
