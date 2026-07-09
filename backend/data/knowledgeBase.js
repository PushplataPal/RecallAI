const knowledgeBase = [
  {
    keyword: "rabbitmq",
    answer: `RabbitMQ was adopted during Sprint 18 after the engineering team observed high latency in the previous message queue.

Reason:
• Reduced latency by 60%
• Better scalability
• Reliable asynchronous communication

Approved By:
Backend Architecture Team

Impact:
Improved overall system performance during peak traffic.`
  },

  {
    keyword: "payment",
    answer: `The Payment API was refactored to improve scalability and reduce response time.

Reason:
• Cleaner architecture
• Easier maintenance
• Better load handling`
  },

  {
    keyword: "redis",
    answer: `Redis was removed because frequent cache invalidation caused inconsistent data.

RabbitMQ was selected as the replacement for asynchronous processing.`
  }
  
];

export default knowledgeBase;