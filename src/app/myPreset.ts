import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

const MyPreset = definePreset(Aura, {
  components: {
    inputtext: {
      root: {
        borderRadius: '1px',
      },
    },
    button: {
      colorScheme: {
        light: {
          root: {
            primary: {
              background: 'red',
              color: 'yellow',
            },
            secondary: {
              background: 'yellow',
              color: 'white',
            },
          },
          outlined: {
            secondary: {
              borderColor: 'red',
            },
          },
        },
        dark: {
          root: {
            primary: {
              background: 'red',
              color: 'yellow',
            },
          },
        },
      },
    },
    select: {
      colorScheme: {
        light: {
          // emptyMessage: {},
          checkmark: {
            color: 'yellow',
          },
          dropdown: {
            color: 'red',
          },
          option: {
            borderRadius: '100px',
            focusBackground: 'yellow',
            selectedFocusBackground: 'red',
          },
          optionGroup: {
            background: 'red',
            color: 'red',
            padding: '100px',
          },
        },
      },
      // option: {
      //   focusColor: 'green',
      // },
    },
  },
  semantic: {
    primary: {
      0: '#ffffff',
      50: '{red.50}',
      100: '{red.100}',
      200: '{red.200}',
      300: '{red.300}',
      400: '{red.400}',
      500: '{red.500}',
      600: '{red.600}',
      700: '{red.700}',
      800: '{red.800}',
      900: '{red.900}',
      950: '{red.950}',
    },
    colorScheme: {
      light: {
        surface: {
          0: '#ffffff',
          50: '{zinc.50}',
          100: '{zinc.100}',
          200: '{zinc.200}',
          300: '{zinc.300}',
          400: '{zinc.400}',
          500: '{zinc.500}',
          600: '{zinc.600}',
          700: '{zinc.700}',
          800: '{zinc.800}',
          900: '{zinc.900}',
          950: '{zinc.950}',
        },
      },
      dark: {
        surface: {
          0: '#ffffff',
          50: '{slate.50}',
          100: '{slate.100}',
          200: '{slate.200}',
          300: '{slate.300}',
          400: '{slate.400}',
          500: '{slate.500}',
          600: '{slate.600}',
          700: '{slate.700}',
          800: '{slate.800}',
          900: '{slate.900}',
          950: '{slate.950}',
        },
      },
    },
  },
});

export default MyPreset;
