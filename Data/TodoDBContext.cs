using Microsoft.EntityFrameworkCore;
using ToDoList.Models;

namespace ToDoList.Data
{
    public class TodoDBContext: DbContext
    {
        public TodoDBContext(DbContextOptions<TodoDBContext> options) : base(options) { }
        public DbSet<TodoItem> TodoItems => Set<TodoItem>();
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<TodoItem>()
                .HasIndex(t => t.TaskName)
                .IsUnique();
            modelBuilder.Entity<TodoItem>()
                .Property(t => t.Status)
                .HasConversion<string>();
        }
    }
}
