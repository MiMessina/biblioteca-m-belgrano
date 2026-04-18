from django.db import models


class Categoria(models.Model):
    nombre = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.nombre


class Libro(models.Model):
    codigo_interno = models.CharField(max_length=20, unique=True)
    titulo = models.CharField(max_length=200)
    autor = models.CharField(max_length=100)
    editorial = models.CharField(max_length=100, blank=True)
    anio_publicacion = models.IntegerField(null=True, blank=True)
    categoria = models.ForeignKey(Categoria, on_delete=models.SET_NULL, null=True, blank=True)
    ejemplares = models.IntegerField(default=1)

    def __str__(self):
        return f"{self.titulo} - {self.autor}"


class Alumno(models.Model):
    legajo = models.CharField(max_length=20, unique=True)
    nombre = models.CharField(max_length=100)
    apellido = models.CharField(max_length=100)
    curso = models.CharField(max_length=50, blank=True)
    turno = models.CharField(max_length=20, choices=[('mañana', 'Mañana'), ('tarde', 'Tarde'), ('noche', 'Noche')], blank=True)

    def __str__(self):
        return f"{self.nombre} {self.apellido} - {self.legajo}"


class Docente(models.Model):
    legajo = models.CharField(max_length=20, unique=True)
    nombre = models.CharField(max_length=100)
    apellido = models.CharField(max_length=100)
    especialidad = models.CharField(max_length=100, blank=True)

    def __str__(self):
        return f"{self.nombre} {self.apellido} - {self.legajo}"


class Prestamo(models.Model):
    libro = models.ForeignKey(Libro, on_delete=models.CASCADE)
    alumno = models.ForeignKey(Alumno, on_delete=models.CASCADE)
    docente_autorizador = models.ForeignKey(Docente, on_delete=models.SET_NULL, null=True, blank=True)
    fecha_prestamo = models.DateField(auto_now_add=True)
    fecha_devolucion = models.DateField(null=True, blank=True)
    estado = models.CharField(max_length=20, choices=[('activo', 'Activo'), ('devuelto', 'Devuelto'), ('atrasado', 'Atrasado')], default='activo')

    def __str__(self):
        return f"{self.libro} -> {self.alumno} [{self.estado}]"
from django.db import models

# Create your models here.

class Categoria(models.Model):
    nombre = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.nombre

class Libro(models.Model):
    codigo_interno = models.CharField(max_length=20, unique=True)
    titulo = models.CharField(max_length=200)
    autor = models.CharField(max_length=100)
    editorial = models.CharField(max_length=100, blank=True)
    anio_publicacion = models.IntegerField(null=True, blank=True)
    categoria = models.ForeignKey(Categoria, on_delete=models.SET_NULL, null=True, blank=True)
    ejemplares = models.IntegerField(default=1)

    def __str__(self):
        return f"{self.titulo} - {self.autor}"

class Alumno(models.Model):
    legajo = models.CharField(max_length=20, unique=True)
    nombre = models.CharField(max_length=100)
    apellido = models.CharField(max_length=100)
    curso = models.CharField(max_length=50, blank=True)
    turno = models.CharField(max_length=20, choices=[('mañana', 'Mañana'), ('tarde', 'Tarde'), ('noche', 'Noche')], blank=True)

    def __str__(self):
        return f"{self.nombre} {self.apellido} - {self.legajo}"

class Docente(models.Model):
    legajo = models.CharField(max_length=20, unique=True)
    nombre = models.CharField(max_length=100)
    apellido = models.CharField(max_length=100)
    especialidad = models.CharField(max_length=100, blank=True)

    def __str__(self):
        return f"{self.nombre} {self.apellido} - {self.legajo}"

class Prestamo(models.Model):
    libro = models.ForeignKey(Libro, on_delete=models.CASCADE)
    alumno = models.ForeignKey(Alumno, on_delete=models.CASCADE)
    docente_autorizador = models.ForeignKey(Docente, on_delete=models.SET_NULL, null=True, blank=True)
    fecha_prestamo = models.DateField(auto_now_add=True)
    fecha_devolucion = models.DateField(null=True, blank=True)
    estado = models.CharField(max_length=20, choices=[('activo', 'Activo'), ('devuelto', 'Devuelto'), ('atrasado', 'Atrasado')], default='activo')

    def __str__(self):
        return f"{self.alumno} - {self.libro} ({self.fecha_prestamo})"

