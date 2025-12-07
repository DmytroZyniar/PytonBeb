# # from django.http import HttpResponse
# from django.shortcuts import render
# def homepage(request):
#     return render(request, 'home.html')
#     # return HttpResponse("Welcome to the homepage!")
from django.shortcuts import render, redirect
from django.contrib.auth import login, logout, authenticate
from .forms import RegisterForm, LoginForm

def home(request):
    return render(request, "home.html")

def register_view(request):
    form = RegisterForm()
    if request.method == "POST":
        form = RegisterForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user)
            return redirect("home")
    return render(request, "register.html", {"form": form})

def login_view(request):
    form = LoginForm()
    if request.method == "POST":
        form = LoginForm(request, data=request.POST)
        if form.is_valid():
            user = form.get_user()
            login(request, user)
            return redirect("home")
    return render(request, "login.html", {"form": form})

def logout_view(request):
    logout(request)
    return redirect("home")
