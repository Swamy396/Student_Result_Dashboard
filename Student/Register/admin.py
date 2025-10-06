from django.contrib import admin
from .models import Registration ,Result

# Register your models here.
class Registrationtable(admin.ModelAdmin):
    list_display=('id','username','email','password','reg_no',)
admin.site.register(Registration,Registrationtable)

class Resulttable(admin.ModelAdmin):
    list_display=('reg_no','name','telugu','english','maths','computer_science','physics',)
admin.site.register(Result,Resulttable)