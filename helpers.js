// Helper functions for processing
function processData(input) {
  // Parse and validate input
  const data = JSON.parse(input);
  
  // Generate output format
  const output = {
    status: 'success',
    data: data,
    timestamp: new Date().toISOString(),
    processed: true
  };
  
  // Return result
  return output;
}

// Utility function for formatting
function formatOutput(result) {
  // Check result validity
  if (!result) return null;
  
  // Format with proper indentation
  return JSON.stringify(result, null, 2);
}

// Export for use
module.exports = { processData, formatOutput };
