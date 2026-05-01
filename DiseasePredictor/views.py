from Accounts.models import SymptomsDisease, PredictedDisease
from Accounts.serializers import PredictedSerializer
from django.shortcuts import render
import pandas as pd
import numpy as np
from django_pandas.io import read_frame
from imblearn.over_sampling import RandomOverSampler
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
from rest_framework.decorators import api_view
from rest_framework.response import Response
import csv
from django.db import transaction
import os
import pickle

def insert_patient_data(request):
 data = os.path.join(os.path.dirname(
 os.path.realpath(__file__)), 'Training.csv')
 with open(data, 'r') as file:
  reader = csv.reader(file)
  next(reader) # Skip the header row
  with transaction.atomic():
   for row in reader:
    # Map the values from the CSV row to the model f
    # Exclude the last column
    symptom_values = [int(value) for value in row[:-1]]
    prognosis = row[-1]
    # Create a new instance of the model
    field_names = [field.name for field in SymptomsDisease._meta.get_fields()
     if field.name != 'id' and field.name != 'prognosis']
    field_values = dict(zip(field_names, symptom_values))
    instance = SymptomsDisease.objects.create(
     prognosis=prognosis,
     **field_values
    )
    # Save the instance to the database
    instance.save()
 return render(request, 'index.html')

def scale_dataset(dataframe, oversample=False):
 X = dataframe[dataframe.columns[:-1]].values
 y = dataframe[dataframe.columns[-1]].values
 scaler = StandardScaler()
 X = scaler.fit_transform(X)
 if oversample:
  ros = RandomOverSampler()
  X, y = ros.fit_resample(X, y)
 data = np.hstack((X, np.reshape(y, (-1, 1))))
 return data, X, y

svm_model = None

def train(request):
 global svm_model
 data = pd.DataFrame.from_records(SymptomsDisease.objects.all().values())
 data, X, y = scale_dataset(data, oversample=True)
 svm_model = SVC(probability=True)
 svm_model = svm_model.fit(X, y)

 with open('model.pkl','wb') as f:
  pickle.dump(svm_model, f)
 return render(request,'index.html')

@api_view()
def predict(request, symtoms=''):
 with open('model.pkl','rb') as f:
  svm_model = pickle.load(f)
 x= np.asanyarray(list(symtoms),dtype=np.int_)
 x= x[1:]
 x=x.reshape(1,-1)
 
 scaler = StandardScaler()
 x= scaler.fit_transform(x)

 X_ = x.reshape(1,-1)
 Y_ = svm_model.predict(X_)

 probas = svm_model.predict_proba(X_)
 top5_indices = np.argsort(probas[0])[::-1][:5]
 top5_values = np.take_along_axis(probas , top5_indices, axis=1)

# get the corresponding class labels
 top5_labels = svm_model.classes_[top5_indices]

# Print the top 5 class labels for the first sample in the t
 pd_list = top5_labels[0][::-1].tolist()
 predicted_disease = pd_list[0]
 Rheumatologist = ['Osteoarthristis', 'Arthritis']
 Cardiologist = ['Heart attack', 'Bronchial Asthma', 'Hypertension']
 ENT_specialist = ['(vertigo) Paroymsal Positional Vertigo', 'Hypothyroidism']
 Neurologist = ['Varicose veins', 'Paralysis (brain hemorrhage)', 'Migraine']
 Allergist_Immunologist = ['Allergy', 'Pneumonia', 'AIDS', 'Common Cold', 'Tuberculosis', 'Malaria']
 Urologist = ['Urinary tract infection', 'Dimorphic hemmorhoids(piles)']
 Dermatologist = ['Acne', 'Chicken pox', 'Fungal infection', 'Psoriasis', 'Impetigo']
 Gastroenterologist = ['Peptic ulcer diseae', 'GERD', 'Chronic cholestasis', 'Alcoholic hepatitis', 'Jaundice', 'hepatitis A', 'Hepatitis B', 'Hepatitis C', 'Hepatitis E']

 consultdoctor = "General Physician"
 if predicted_disease in Rheumatologist:
  consultdoctor = "Rheumatologist"
 elif predicted_disease in Cardiologist:
  consultdoctor = "Cardiologist"
 elif predicted_disease in ENT_specialist:
  consultdoctor = "ENT specialist"
 elif predicted_disease in Neurologist:
  consultdoctor = "Neurologist"
 elif predicted_disease in Allergist_Immunologist:
  consultdoctor = "Allergist_Immunologist"
 elif predicted_disease in Urologist:
  consultdoctor = "Urologist"
 elif predicted_disease in Dermatologist:
  consultdoctor = "Dermatologist"
 elif predicted_disease in Gastroenterologist:
  consultdoctor = "Gastroenterologist"
 else:
  consultdoctor = "other"

 pd_prob = top5_values[0][::-1].astype(float).tolist()
 PredictedDisease.objects.all().delete()
 PredictedDisease.objects.create(diseases=pd_list, diseases_prob=pd_prob, consultation=consultdoctor)
 data = PredictedDisease.objects.all()
 serializer = PredictedSerializer(data, many=True)
 return Response(serializer.data, template_name=None)
