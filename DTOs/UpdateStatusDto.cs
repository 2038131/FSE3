
using System.ComponentModel.DataAnnotations;
using ToDoList.Models;

namespace ToDoList.DTOs
{
    public class UpdateStatusDto
    {
        [Required, StringLength(100)]
        public string TaskName { get; set; } = default!;
        [Required]
        public Models.TaskStatus TaskStatus { get; set; }

    }
}
