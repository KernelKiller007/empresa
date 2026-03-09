export default function ({ route, redirect }) {
  // Rutas que no requieren autenticación
  const publicRoutes = ['/', '/login', '/register', '/about', '/products']
  
  // Si la ruta no es pública y no hay sesión, redirigir al login
  if (!publicRoutes.includes(route.path)) {
    const isAuthenticated = localStorage.getItem('isAuthenticated')
    
    if (!isAuthenticated) {
      return redirect('/login')
    }
  }
}
