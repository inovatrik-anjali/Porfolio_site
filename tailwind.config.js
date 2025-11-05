module.exports = {
  purge: [],
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
      fontFamily: {
        sans: ["Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
        
        
      },

       letterSpacing: {
        tightest: "-0.5px", // custom spacing
      },
       colors: {
        myblue: "#3B82F6",   // blue-500
        mypurple: "#9333EA", // purple-600
        mypink: "#EC4899",   // pink-400
        darkblue: '#111a2e',  //darkblue
        mygrey:"#f0f2fa",
        myblue2: "#754da3",
        blue:"#5d09e6ff",
        btnbg:"#a27cc2",
        fblue1:"#151e38",
        fblue2:"#312f75",
        formbg:"#7b438f",
        
        
      },
    },

    
  },
  variants: {
    extend: {},
  },
  plugins: [],
}
