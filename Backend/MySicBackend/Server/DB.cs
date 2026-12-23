using Microsoft.EntityFrameworkCore;
using Server.Models;
using System;
namespace Server_db;


public class Db : DbContext
{
    public DbSet<User> Users { get; set; }

    public Db(DbContextOptions<Db> options) : base(options)
    {

    }
}
