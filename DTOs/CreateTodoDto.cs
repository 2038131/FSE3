using System.ComponentModel.DataAnnotations;
using ToDoList.Models;

namespace ToDoList.DTOs
{
    public class CreateTodoDTO
    {
        [Required, StringLength(100)]
        public string TaskName { get; set; } = default!;
        [Required, StringLength(1000)]
        public string Description { get; set; } = default!;
        [Required]
        public DateTime StartDate { get; set; }
        [Required]
        public DateTime EndDate { get; set; }
        [Range(1, int.MaxValue)]
        public int TotalEffort { get; set; }
        [Required]
        public Models.TaskStatus Status { get; set; }

    }
}
