from django.contrib import admin
from .models import Transaction, UserBooks

admin.site.register([Transaction, UserBooks])
