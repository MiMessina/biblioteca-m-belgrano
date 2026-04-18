from django.shortcuts import render
from rest_framework import viewsets
from .models import Categoria, Libro, Alumno, Docente, Prestamo
from .serializers import CategoriaSerializer, LibroSerializer, AlumnoSerializer, DocenteSerializer, PrestamoSerializer

def dashboard(request):
    return render(request, 'empleados/dashboard.html')

class CategoriaViewSet(viewsets.ModelViewSet):
    queryset = Categoria.objects.all()
    serializer_class = CategoriaSerializer

class LibroViewSet(viewsets.ModelViewSet):
    queryset = Libro.objects.all()
    serializer_class = LibroSerializer

class AlumnoViewSet(viewsets.ModelViewSet):
    queryset = Alumno.objects.all()
    serializer_class = AlumnoSerializer

class DocenteViewSet(viewsets.ModelViewSet):
    queryset = Docente.objects.all()
    serializer_class = DocenteSerializer

class PrestamoViewSet(viewsets.ModelViewSet):
    queryset = Prestamo.objects.all()
    serializer_class = PrestamoSerializer
    serializer_class = PrestamoSerializer
