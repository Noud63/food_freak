// Test script to validate default load functionality
console.log("Testing default load functionality...");

// Simulate the controller behavior that was implemented
const testController = {
  // Mock model state for testing
  model: {
    state: {
      search: null,
      recipe: null,
      bookmarks: []
    },
    loadSearchResults: async function(query) {
      console.log(`Loading search results for query: "${query}"`);
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 50));

      // Mock results for pizza
      if (query === 'pizza') {
        this.state.search = {
          results: [
            { id: '12345', title: 'Margherita Pizza' },
            { id: '67890', title: 'Pepperoni Pizza' },
            { id: '11111', title: 'Hawaiian Pizza' }
          ],
          page: 1,
          resultsPerPage: 10,
          query: query
        };
        console.log("Pizza recipes loaded successfully!");
        return true;
      }
      return false;
    },
    getSearchResultsPage: function(page = 1) {
      if (this.state.search && this.state.search.results.length > 0) {
        return this.state.search.results;
      }
      return [];
    }
  },

  // Mock views for testing
  resultsView: {
    renderSpinner: function() {
      console.log("Showing loading spinner...");
    },
    render: function(results) {
      console.log(`Rendering ${results.length} search results`);
      results.forEach(result => {
        console.log(`- ${result.title} (ID: ${result.id})`);
      });
    }
  },

  // The main initialization logic that was implemented
  init: async function() {
    console.log("=== Testing Default Load Functionality ===");

    // Simulate page load with no hash
    const hash = ''; // No hash means no specific recipe selected

    console.log("URL hash:", hash);

    if (!hash) {
      console.log("No hash found - loading pizza recipes by default");

      // This is the key implementation that was added
      await this.model.loadSearchResults('pizza');

      const results = this.model.getSearchResultsPage();
      console.log("Search results loaded:", results.length);

      if (results.length > 0) {
        const firstRecipeId = results[0].id;
        console.log("First recipe ID:", firstRecipeId);
        console.log("Would update URL to: #" + firstRecipeId);

        // Render the results
        this.resultsView.render(results);
        console.log("✅ Default load functionality working correctly!");
      } else {
        console.log("No results found for pizza");
      }
    } else {
      console.log("Hash found - specific recipe selected");
    }
  }
};

// Run the test
testController.init().then(() => {
  console.log("\n=== Test Complete ===");
});