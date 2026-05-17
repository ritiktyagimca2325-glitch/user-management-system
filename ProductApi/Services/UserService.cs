using System;
using ProductApi.DTOs;
using ProductApi.Models;
using ProductApi.Repositories;

namespace ProductApi.Services
{

    public class UserService : IUserService
    {
        private readonly IUserRepository _repo;
        public UserService(IUserRepository repo)
        {
            _repo = repo;
        }
         async Task<User> IUserService.Register(RegisterDto dto)
        {
            var user = new User
            {
                Username = dto.Username,
                Password = dto.Password
            };

            return await _repo.Register(user);
        }

         async Task<User> IUserService.Login(LoginDto dto)
        {
            return await _repo.Login(dto.Username, dto.Password);
        }

        }
    }

