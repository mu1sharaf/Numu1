// Test script to demonstrate the AI Assistant functionality
// This script will make requests to both child and parent AI modes

const testMessages = {
  child: [
    "كم أحتاج أوفر من مصروفي؟",
    "أريد أشتري لعبة جديدة",
    "كيف أوفر فلوس؟",
    "ما هي أفضل طريقة للادخار؟"
  ],
  parent: [
    "كيف أتابع عادات الإنفاق عند أطفالي؟",
    "أريد إنشاء ميزانية لأطفالي",
    "كيف أعلم طفلي قيمة المال؟",
    "ما أفضل استراتيجية للادخار العائلي؟"
  ]
};

const calculatorTests = [
  {
    type: 'savings',
    params: {
      monthlyIncome: 5000,
      targetAmount: 10000,
      currentSavings: 2000,
      months: 12
    }
  },
  {
    type: 'budget',
    params: {
      income: 8000,
      expenses: 6000,
      savingsGoal: 20
    }
  }
];

async function testAIAssistant() {
  const baseUrl = 'http://localhost:5000';
  
  console.log('🤖 Testing Smart AI Assistant with OpenAI GPT-4o');
  console.log('================================================\n');

  // Test Child Mode
  console.log('👶 TESTING CHILD MODE (Age 6-14)');
  console.log('=================================');
  
  for (const message of testMessages.child) {
    try {
      console.log(`\n📤 Child asks: "${message}"`);
      
      const response = await fetch(`${baseUrl}/api/ai-chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': 'connect.sid=test-session' // Demo session
        },
        body: JSON.stringify({
          message: message,
          mode: 'child',
          context: {}
        })
      });
      
      const result = await response.json();
      console.log(`🤖 AI Response: ${result.message}`);
      console.log(`📂 Category: ${result.category}`);
      
      if (result.suggestions && result.suggestions.length > 0) {
        console.log(`💡 Suggestions: ${result.suggestions.join(', ')}`);
      }
      
    } catch (error) {
      console.error('❌ Error testing child mode:', error.message);
    }
    
    // Add small delay between requests
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  // Test Parent Mode
  console.log('\n\n👨‍👩‍👧‍👦 TESTING PARENT MODE (Adults)');
  console.log('===============================');
  
  for (const message of testMessages.parent) {
    try {
      console.log(`\n📤 Parent asks: "${message}"`);
      
      const response = await fetch(`${baseUrl}/api/ai-chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': 'connect.sid=test-session' // Demo session
        },
        body: JSON.stringify({
          message: message,
          mode: 'parent',
          context: {}
        })
      });
      
      const result = await response.json();
      console.log(`🤖 AI Response: ${result.message}`);
      console.log(`📂 Category: ${result.category}`);
      
      if (result.suggestions && result.suggestions.length > 0) {
        console.log(`💡 Suggestions: ${result.suggestions.join(', ')}`);
      }
      
      if (result.calculatorResult) {
        console.log(`🧮 Calculator Result: ${result.calculatorResult.result}`);
        console.log(`📊 Explanation: ${result.calculatorResult.explanation}`);
      }
      
    } catch (error) {
      console.error('❌ Error testing parent mode:', error.message);
    }
    
    // Add small delay between requests
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  // Test Calculator Functions
  console.log('\n\n🧮 TESTING AI CALCULATOR');
  console.log('=======================');
  
  for (const calcTest of calculatorTests) {
    try {
      console.log(`\n📤 Calculator Type: ${calcTest.type}`);
      console.log(`📊 Parameters:`, calcTest.params);
      
      const response = await fetch(`${baseUrl}/api/ai-calculator`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Cookie': 'connect.sid=test-session' // Demo session
        },
        body: JSON.stringify(calcTest)
      });
      
      const result = await response.json();
      console.log(`🧮 Result: ${result.result}`);
      console.log(`📝 Explanation: ${result.explanation}`);
      
      if (result.recommendations && result.recommendations.length > 0) {
        console.log(`💡 Recommendations: ${result.recommendations.join(', ')}`);
      }
      
    } catch (error) {
      console.error('❌ Error testing calculator:', error.message);
    }
    
    // Add small delay between requests
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  console.log('\n✅ AI Assistant testing completed!');
  console.log('Check the server console logs for detailed AI responses.');
}

// Run the test if this file is executed directly
if (require.main === module) {
  testAIAssistant().catch(console.error);
}

module.exports = { testAIAssistant };