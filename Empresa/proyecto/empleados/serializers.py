from rest_framework import serializers
from .models import Categoria, Libro, Alumno, Docente, Prestamo

class CategoriaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Categoria
        fields = '__all__'

class LibroSerializer(serializers.ModelSerializer):
    categoria = CategoriaSerializer(read_only=True)
    categoria_id = serializers.IntegerField(write_only=True, required=False)

    class Meta:
        model = Libro
        fields = '__all__'

class AlumnoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Alumno
        fields = '__all__'

class DocenteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Docente
        fields = '__all__'

class PrestamoSerializer(serializers.ModelSerializer):
    libro = LibroSerializer(read_only=True)
    alumno = AlumnoSerializer(read_only=True)
    docente_autorizador = DocenteSerializer(read_only=True)
    libro_id = serializers.IntegerField(write_only=True)
    alumno_id = serializers.IntegerField(write_only=True)
    docente_autorizador_id = serializers.IntegerField(write_only=True, required=False)

    class Meta:
        model = Prestamo
        fields = '__all__'