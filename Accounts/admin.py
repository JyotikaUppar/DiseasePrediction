from django.contrib import admin
from .models import AppUser, PatientProfile, DoctorProfile, SymptomsDisease

admin.site.register(AppUser)
admin.site.register(PatientProfile)
admin.site.register(DoctorProfile)
admin.site.register(SymptomsDisease)    
