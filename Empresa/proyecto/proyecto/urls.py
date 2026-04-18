from pathlib import Path

from django.contrib import admin
from django.urls import path, include, re_path
from django.views.generic import TemplateView
from django.views.static import serve
from empleados import urls

BASE_DIR = Path(__file__).resolve().parent.parent

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(urls.urlpatterns)),
    path('', TemplateView.as_view(template_name='index.html')),
    re_path(r'^assets/(?P<path>.*)$', serve, {'document_root': BASE_DIR / 'dist' / 'assets'}),
    re_path(r'^favicon\.svg$', serve, {'path': 'favicon.svg', 'document_root': BASE_DIR / 'dist'}),
]