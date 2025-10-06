from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator


# Create your models here.

class Registration(models.Model):
    reg_no = models.BigIntegerField(
    validators=[
        MinValueValidator(1000000000),   # minimum 10-digit number
        MaxValueValidator(9999999999),   # maximum 10-digit number
    ],unique=True
    )
    username = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=100)

    def __str__(self):
        return self.username

class Result(models.Model):
    reg_no=models.BigIntegerField(
    validators=[
        MinValueValidator(1000000000),   # minimum 10-digit number
        MaxValueValidator(9999999999),   # maximum 10-digit number
    ],unique=True
    )
    name=models.CharField(max_length=50)
    telugu=models.IntegerField(
        validators=[MinValueValidator(0), MaxValueValidator(100)]
    )
    english=models.IntegerField(
        validators=[MinValueValidator(0), MaxValueValidator(100)]
    )
    maths=models.IntegerField(
        validators=[MinValueValidator(0), MaxValueValidator(100)]
    )
    computer_science=models.IntegerField(
        validators=[MinValueValidator(0), MaxValueValidator(100)]
    )
    physics=models.IntegerField(
        validators=[MinValueValidator(0), MaxValueValidator(100)]
    )
    def __str__(self):
        return str(self.reg_no)
    