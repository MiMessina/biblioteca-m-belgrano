from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CategoriaViewSet, LibroViewSet, AlumnoViewSet, DocenteViewSet, PrestamoViewSet

router = DefaultRouter()
router.register(r'categorias', CategoriaViewSet)
router.register(r'libros', LibroViewSet)
router.register(r'alumnos', AlumnoViewSet)
router.register(r'docentes', DocenteViewSet)
router.register(r'prestamos', PrestamoViewSet)

urlpatterns = [
    path('', include(router.urls)),
]