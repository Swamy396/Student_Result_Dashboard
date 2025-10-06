from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
from .models import Registration , Result
from django.db.models import Q
from rest_framework.decorators import api_view, permission_classes 
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated



@csrf_exempt
@api_view(['POST'])
def register(request):
    try:
        #print(f"Raw request body: {request.body}") # Added for debugging
        data = json.loads(request.body)
        reg_no = int(data.get('reg_no'))
        username = data.get('name')
        email = data.get('email')
        password = data.get('password')
        #print(f"Extracted data - Username: {username}, Email: {email}, Password: {password}") # Added for debugging

        if not username or not email or not password or not reg_no:
            return JsonResponse({'error': 'username, email, password and registration number are required'})

        
        if Registration.objects.filter(Q(email=email) | Q(reg_no=reg_no)).exists():
            return JsonResponse({'message': 'User have already registered'})
        if reg_no>=1000000000 or reg_no<=9999999999:
            user = Registration.objects.create(reg_no=reg_no,username=username, email=email, password=password)
            user.save()
            return JsonResponse({'message': 'User registered successfully'})
        return JsonResponse({'error': 'Invalid registration number'})
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid JSON'})
    except Exception as e:
        return JsonResponse({'error': str(e)})


@csrf_exempt
@api_view(['POST'])
def login_view(request):
    """Login. Expects JSON: {username, password}"""
    # if request.method != 'POST':
    #     return JsonResponse({'error': 'Only POST allowed'}, status=405)
    try:
        data = json.loads(request.body)
        email = data.get('email')
        password = data.get('password')

        if not email or not password:
            return JsonResponse({'error': 'username and password are required'}, status=400)

        user = Registration.objects.filter(email=email).first()

        if user is None or user.password != password: # Assuming plain text password for now, should be hashed
            return JsonResponse({'error': 'Invalid credentials'}, status=401)
        
        refresh = RefreshToken.for_user(user)
        return JsonResponse({
        'refresh': str(refresh),
        'access': str(refresh.access_token),
        })
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid JSON'}, status=400)
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

@csrf_exempt
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def forget(request):
    if request.method != 'POST':
        return JsonResponse({'error':'Bad Request'},status=405)
    data=json.loads(request.body)
    email = data.get('email')
    password = data.get('password')

    user=Registration.objects.filter(email=email).first()
    if user :
        user.password=password
        user.save()
        return JsonResponse({'msg':'You have set the password '})
    else:
        return JsonResponse({'msg':'User Not Found'})
    

@csrf_exempt
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def result(request):
    # if request.method !='GET':
    #     return JsonResponse({'error':'Bad Request'})
    try:
        # data=json.loads(request.body)
        # reg_no=data.get('reg_no')
        reg_no = request.GET.get('reg_no')
        user=Result.objects.filter(reg_no=reg_no).first()
        student_status="Fail"
        if user.telugu>=35 and user.english>=35 and  user.maths>=35 and user.computer_science>=35 and user.physics>=35:
            student_status="Pass"
        if user:
            data = {
            'reg_no': user.reg_no,
            'name':user.name,
            'telugu': user.telugu,
            'english': user.english,
            'maths': user.maths,
            'computer_science': user.computer_science,
            'physics': user.physics,
            'result':student_status,
            }
            return JsonResponse({'user':data})
        else:
            return JsonResponse({"error":"Result Not Found"})
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid JSON'})
    except Exception as e:
        return JsonResponse({'error': str(e)})


