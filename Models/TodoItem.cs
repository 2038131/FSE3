using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ToDoList.Models
{
    public class TodoItem
    {
        public int Id { get; set; }
        [Required, StringLength(100)]
        public string TaskName { get; set; } = default!;
        [Required, StringLength(1000)]
        public string Description { get; set; } = default!;
        [Required]
        public DateTime StartDate { get; set; }
        [Required]
        public DateTime EndDate { get; set; }
        [Required]
        public TaskStatus Status { get; set; }
        [Range(1, int.MaxValue , ErrorMessage = "Total Effort must be > 0")]
        public int TotalEffort { get; set; }

    }
}
