from django.urls import path
from .views import train, insert_patient_data, predict

urlpatterns = [
    path('train/', train, name='train'),
    path('insert-data/', insert_patient_data, name='insert_patient_data'),
    path('prediction/<str:symtoms>', predict, name='predict'),
]

