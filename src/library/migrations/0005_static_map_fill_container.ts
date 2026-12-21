import type { Migration } from "@yext/visual-editor";

export const renameStaticMapFillContainer: Migration = {
  StaticMapSection: {
    action: "updated",
    propTransformation: (props) => {
      if (props.styles?.edgeToEdge === undefined) {
        return props;
      }

      const { edgeToEdge: previousFillContainer, ...styles } = props.styles;
      return {
        ...props,
        styles: {
          ...styles,
          fillContainer: styles.fillContainer ?? previousFillContainer,
        },
      };
    },
  },
};
