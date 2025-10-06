from django.urls import path
from . import views

urlpatterns = [
    path('register', views.register, name='register'),
    path('login', views.login_view, name='login'),
    path('forget', views.forget, name='forget'),
    path('result', views.result, name='result'),
    # path('hash', views.HashTag, name='hash'),
]
