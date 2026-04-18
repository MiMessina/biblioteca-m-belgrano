from django.contrib import admin
from .models import Categoria, Libro, Alumno, Docente, Prestamo

@admin.register(Categoria)
class CategoriaAdmin(admin.ModelAdmin):
    list_display = ('nombre',)
    search_fields = ('nombre',)

@admin.register(Libro)
class LibroAdmin(admin.ModelAdmin):
    list_display = ('titulo', 'autor', 'categoria', 'codigo_interno', 'ejemplares')
    search_fields = ('titulo', 'autor', 'codigo_interno')
    list_filter = ('categoria', 'anio_publicacion')

@admin.register(Alumno)
class AlumnoAdmin(admin.ModelAdmin):
    list_display = ('legajo', 'nombre', 'apellido', 'curso', 'turno')
    search_fields = ('legajo', 'nombre', 'apellido')

@admin.register(Docente)
class DocenteAdmin(admin.ModelAdmin):
    list_display = ('legajo', 'nombre', 'apellido', 'especialidad')
    search_fields = ('legajo', 'nombre', 'apellido')

@admin.register(Prestamo)
class PrestamoAdmin(admin.ModelAdmin):
    list_display = ('libro', 'alumno', 'fecha_prestamo', 'fecha_devolucion', 'estado', 'docente_autorizador')
    search_fields = ('libro__titulo', 'alumno__nombre', 'alumno__apellido')
    list_filter = ('estado', 'fecha_prestamo')