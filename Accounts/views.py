from django.db import connection
from django.shortcuts import render
from django.contrib.auth import get_user_model, login, logout
from django.http import JsonResponse
from rest_framework.authentication import SessionAuthentication
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions, status, generics

# Local imports
from .serializers import UserRegisterSerializer, UserLoginSerializer, UserSerializer, PatientSerializer, DoctorProfileSerializer
from .validations import custom_validation, validate_email, validate_password 
from .models import DoctorProfile, AppUser

from django.core.exceptions import ValidationError

class UserRegister(APIView):
    permission_classes = (permissions.AllowAny,)
    
    def post(self, request):
        try:
            clean_data = custom_validation(request.data)
        except ValidationError as e:
            msg = e.message if hasattr(e, 'message') else str(e.messages[0] if hasattr(e, 'messages') else e)
            return Response({'detail': msg}, status=status.HTTP_400_BAD_REQUEST)
            
        serializer = UserRegisterSerializer(data=clean_data)
        if serializer.is_valid():
            user = serializer.create(clean_data)
            if user:
                return Response(serializer.data, status=status.HTTP_201_CREATED)
        else:
            # Extract first error string
            first_error = next(iter(serializer.errors.values()))[0]
            return Response({'detail': str(first_error)}, status=status.HTTP_400_BAD_REQUEST)
            
        return Response(status=status.HTTP_400_BAD_REQUEST)

class UserLogin(APIView):
    permission_classes = (permissions.AllowAny,)
    authentication_classes = (SessionAuthentication,)

    def post(self, request):
        data = request.data
        validate_email(data)
        validate_password(data)
        
        serializer = UserLoginSerializer(data=data)
        if serializer.is_valid(raise_exception=True):
            user = serializer.check_user(data)
            login(request, user)
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(status=status.HTTP_400_BAD_REQUEST)

class UserLogout(APIView):
    permission_classes = (permissions.AllowAny,)
    
    def post(self, request):
        logout(request)
        return Response(status=status.HTTP_200_OK)

class UserView(APIView):
    permission_classes = (permissions.IsAuthenticated,)
    authentication_classes = (SessionAuthentication,)
    
    def get(self, request):
        serializer = UserSerializer(request.user)
        return Response({'user': serializer.data}, status=status.HTTP_200_OK)

def check_email(request):
    email = request.GET.get('email')
    if email:
        exists = AppUser.objects.filter(email=email).exists()
        return JsonResponse({'email_exists': exists})
    return JsonResponse({'error': 'Email parameter is missing'}, status=400)

class PatientProfile(APIView):
    permission_classes = (permissions.IsAuthenticated,)
    authentication_classes = (SessionAuthentication,)
    
    def get(self, request):
        try:
            profile = request.user.patientprofile
            serializer = PatientSerializer(profile)
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Exception:
            return Response({'error': 'User does not have a profile'}, status=status.HTTP_404_NOT_FOUND)

    def put(self, request):
        try:
            profile = request.user.patientprofile
            serializer = PatientSerializer(profile, data=request.data, partial=True)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data, status=status.HTTP_200_OK)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        except Exception:
            return Response({'error': 'Profile not found'}, status=404)

class DoctorProfileListAPIView(generics.ListAPIView):
    serializer_class = DoctorProfileSerializer
    
    def get_queryset(self):
        speciality = self.kwargs.get('sp', '')
        if speciality == 'All':
            queryset = DoctorProfile.objects.all()
        else:
            queryset = DoctorProfile.objects.filter(speciality__icontains=speciality)
        return queryset.order_by('?')[:12]

def insert_data(request):
    query = """
    INSERT INTO Accounts_doctorprofile (name, speciality, sex, experience, work_address, mobile_no, img_link, profile_link)
    VALUES (%s, %s, %s, %s, %s, %s, %s, %s);
    """
    values = [
        # Family Medicine
        ('Dr. John Smith', 'Family Medicine', 'male', '15', '123 Main St', '555-0101', 'http://img.com', 'http://prof.com'),
        ('Dr. Emma Thompson', 'Family Medicine', 'female', '12', '456 Elm St', '555-0102', 'http://img.com', 'http://prof.com'),
        ('Dr. David Wilson', 'Family Medicine', 'male', '10', '789 Oak St', '555-0103', 'http://img.com', 'http://prof.com'),
        ('Dr. Lily Rodriguez', 'Family Medicine', 'female', '8', '321 Maple St', '555-0104', 'http://img.com', 'http://prof.com'),
        # Internal Medicine
        ('Dr. Emily Johnson', 'Internal Medicine', 'female', '20', '123 Main St', '555-0201', 'http://img.com', 'http://prof.com'),
        ('Dr. Benjamin Davis', 'Internal Medicine', 'male', '18', '456 Elm St', '555-0202', 'http://img.com', 'http://prof.com'),
        ('Dr. Sophia Thompson', 'Internal Medicine', 'female', '22', '789 Oak St', '555-0203', 'http://img.com', 'http://prof.com'),
        ('Dr. Daniel Wilson', 'Internal Medicine', 'male', '16', '321 Maple St', '555-0204', 'http://img.com', 'http://prof.com'),
        # Pediatrician
        ('Dr. Michael Johnson', 'Pediatrician', 'male', '18', '123 Main St', '555-0301', 'http://img.com', 'http://prof.com'),
        ('Dr. Abigail Smith', 'Pediatrician', 'female', '15', '456 Elm St', '555-0302', 'http://img.com', 'http://prof.com'),
        ('Dr. Ethan Davis', 'Pediatrician', 'male', '10', '789 Oak St', '555-0303', 'http://img.com', 'http://prof.com'),
        ('Dr. Isabella Wilson', 'Pediatrician', 'female', '12', '321 Maple St', '555-0304', 'http://img.com', 'http://prof.com'),
        # Gynecologist
        ('Dr. Olivia Davis', 'Gynecologist', 'female', '25', '123 Main St', '555-0401', 'http://img.com', 'http://prof.com'),
        ('Dr. Liam Johnson', 'Gynecologist', 'male', '22', '456 Elm St', '555-0402', 'http://img.com', 'http://prof.com'),
        ('Dr. Ava Brown', 'Gynecologist', 'female', '20', '789 Oak St', '555-0403', 'http://img.com', 'http://prof.com'),
        ('Dr. Noah Thompson', 'Gynecologist', 'male', '18', '321 Maple St', '555-0404', 'http://img.com', 'http://prof.com'),
        # Cardiologist
        ('Dr. Benjamin Smith', 'Cardiologist', 'male', '22', '123 Main St', '555-0501', 'http://img.com', 'http://prof.com'),
        ('Dr. Charlotte Johnson', 'Cardiologist', 'female', '20', '456 Elm St', '555-0502', 'http://img.com', 'http://prof.com'),
        ('Dr. Samuel Brown', 'Cardiologist', 'male', '18', '789 Oak St', '555-0503', 'http://img.com', 'http://prof.com'),
        ('Dr. Grace Thompson', 'Cardiologist', 'female', '16', '321 Maple St', '555-0504', 'http://img.com', 'http://prof.com'),
        # Oncologist
        ('Dr. William Wilson', 'Oncologist', 'male', '30', '123 Main St', '555-1201', 'http://img.com', 'http://prof.com'),
        ('Dr. Sophia Johnson', 'Oncologist', 'female', '28', '456 Elm St', '555-1202', 'http://img.com', 'http://prof.com'),
        # Gastroenterologist
        ('Dr. Olivia Smith', 'Gastroenterologist', 'female', '25', '123 Main St', '555-1301', 'http://img.com', 'http://prof.com'),
        ('Dr. Liam Johnson', 'Gastroenterologist', 'male', '22', '456 Elm St', '555-1302', 'http://img.com', 'http://prof.com'),
        # Pulmonologist
        ('Dr. Benjamin Wilson', 'Pulmonologist', 'male', '20', '123 Main St', '555-0601', 'http://img.com', 'http://prof.com'),
        ('Dr. Charlotte Johnson', 'Pulmonologist', 'female', '18', '456 Elm St', '555-0602', 'http://img.com', 'http://prof.com'),
        # Ophthalmologist
        ('Dr. William Smith', 'Ophthalmologist', 'male', '18', '123 Main St', '555-0701', 'http://img.com', 'http://prof.com'),
        ('Dr. Sophia Johnson', 'Ophthalmologist', 'female', '16', '456 Elm St', '555-0702', 'http://img.com', 'http://prof.com'),
        # Psychiatrist
        ('Dr. William Smith', 'Psychiatrist', 'male', '18', '123 Main St', '555-0801', 'http://img.com', 'http://prof.com'),
        ('Dr. Sophia Johnson', 'Psychiatrist', 'female', '16', '456 Elm St', '555-0802', 'http://img.com', 'http://prof.com'),
        # Radiologist
        ('Dr. Benjamin Wilson', 'Radiologist', 'male', '20', '123 Main St', '555-0901', 'http://img.com', 'http://prof.com'),
        ('Dr. Charlotte Johnson', 'Radiologist', 'female', '18', '456 Elm St', '555-0902', 'http://img.com', 'http://prof.com'),
        # Anesthesiologist
        ('Dr. William Smith', 'Anesthesiologist', 'male', '18', '123 Main St', '555-1001', 'http://img.com', 'http://prof.com'),
        ('Dr. Sophia Johnson', 'Anesthesiologist', 'female', '16', '456 Elm St', '555-1002', 'http://img.com', 'http://prof.com'),
        # Physician Executive
        ('Dr. Benjamin Wilson', 'Physician Executive', 'male', '20', '123 Main St', '555-1101', 'http://img.com', 'http://prof.com'),
        ('Dr. Charlotte Johnson', 'Physician Executive', 'female', '18', '456 Elm St', '555-1102', 'http://img.com', 'http://prof.com'),
        # Infectious Disease
        ('Dr. William Smith', 'Infectious Disease', 'male', '18', '123 Main St', '555-1401', 'http://img.com', 'http://prof.com'),
        # Nephrologist
        ('Dr. Olivia Smith', 'Nephrologist', 'female', '25', '123 Main St', '555-1501', 'http://img.com', 'http://prof.com'),
        # Endocrinologist
        ('Dr. Benjamin Wilson', 'Endocrinologist', 'male', '20', '123 Main St', '555-1601', 'http://img.com', 'http://prof.com'),
        # Otolaryngologist
        ('Dr. Olivia Smith', 'Otolaryngologist', 'female', '25', '123 Main St', '555-1701', 'http://img.com', 'http://prof.com'),
        # Dermatologist
        ('Dr. Benjamin Wilson', 'Dermatologist', 'male', '20', '123 Main St', '555-1801', 'http://img.com', 'http://prof.com'),
        # Neurologist
        ('Dr. Olivia Smith', 'Neurologist', 'female', '25', '123 Main St', '555-1901', 'http://img.com', 'http://prof.com'),
        # Surgeon
        ('Dr. Olivia Smith', 'Surgeon', 'female', '25', '123 Main St', '555-2001', 'http://img.com', 'http://prof.com'),
    ]
    with connection.cursor() as cursor: 
        cursor.executemany(query, values) 
    return render(request, 'index.html')

def check_admin(request): 
    email = request.GET.get('email') 
    if email: 
        try:
            user = AppUser.objects.get(email=email)
            is_superuser = user.is_superuser 
            response_data = {
                'email_exists': True, 
                'is_superuser': is_superuser
            }
            return JsonResponse(response_data) 
        except AppUser.DoesNotExist: 
            response_data = {
                'email_exists': False, 
                'is_superuser': False
            }
            return JsonResponse(response_data) 
    else: 
        response_data = {'error': 'Email parameter is missing'} 
        return JsonResponse(response_data, status=400)