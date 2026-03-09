export const theme = {
    colors: {
        background: {
            app: '#F5F2EB',
            surface: '#FFFFFF',
            section: '#E5DED0',
            highlightSoft: '#FFF7ED',
        },
        text: {
            primary: '#1F2933',
            secondary: '#4B5563',
            tertiary: '#9CA3AF',
            inverse: '#FFFFFF',
        },
        border: {
            subtle: '#E5E7EB',
        },
        accent: {
            primary: '#F97316',
            positive: '#16A34A',
            negative: '#DC2626',
            warning: '#CA8A04',
            neutral: '#FACC15',
        },
        sentimentBg: {
            bull: '#DCFCE7',
            bear: '#FEE2E2',
            neutral: '#FEF9C3',
        },
    },

    spacing: {
        xs: 4,
        sm: 8,
        md: 12,
        lg: 16,
        xl: 24,
        '2xl': 32,
    },

    radius: {
        sm: 8,
        md: 12,
        lg: 16,
        pill: 999,
    },

    typography: {
        fontFamily: {
            regular: 'Inter-Regular',
            medium: 'Inter-Medium',
            semibold: 'Inter-SemiBold',
            bold: 'Inter-Bold',
        },
        heading1: {
            fontSize: 24,
            lineHeight: 32,
            fontFamily: 'Inter-SemiBold',
        },
        heading2: {
            fontSize: 20,
            lineHeight: 28,
            fontFamily: 'Inter-SemiBold',
        },
        heading3: {
            fontSize: 16,
            lineHeight: 22,
            fontFamily: 'Inter-SemiBold',
        },
        body: {
            fontSize: 14,
            lineHeight: 20,
            fontFamily: 'Inter-Regular',
        },
        bodyStrong: {
            fontSize: 14,
            lineHeight: 20,
            fontFamily: 'Inter-SemiBold',
        },
        meta: {
            fontSize: 12,
            lineHeight: 16,
            fontFamily: 'Inter-Regular',
        },
        button: {
            fontSize: 15,
            lineHeight: 20,
            fontFamily: 'Inter-SemiBold',
        },
    },

    components: {
        button: {
            primary: {
                height: 48,
                paddingHorizontal: 16,
                borderRadius: 12,
                backgroundColor: '#F97316',
                textColor: '#FFFFFF',
            },
            secondary: {
                height: 48,
                paddingHorizontal: 16,
                borderRadius: 12,
                backgroundColor: '#FFFFFF',
                borderColor: '#E5E7EB',
                borderWidth: 1,
                textColor: '#1F2933',
            },
        },

        chip: {
            base: {
                height: 32,
                paddingHorizontal: 12,
                borderRadius: 16,
            },
            selected: {
                backgroundColor: '#F97316',
                textColor: '#FFFFFF',
                borderWidth: 0,
            },
            unselected: {
                backgroundColor: '#FFFFFF',
                textColor: '#4B5563',
                borderColor: '#E5E7EB',
                borderWidth: 1,
            },
        },

        sentimentPill: {
            height: 24,
            paddingHorizontal: 10,
            borderRadius: 12,
            variants: {
                bull: {
                    backgroundColor: '#DCFCE7',
                    textColor: '#16A34A',
                },
                bear: {
                    backgroundColor: '#FEE2E2',
                    textColor: '#DC2626',
                },
                neutral: {
                    backgroundColor: '#FEF9C3',
                    textColor: '#CA8A04',
                },
            },
        },

        card: {
            default: {
                backgroundColor: '#FFFFFF',
                borderRadius: 16,
                padding: 12,
            },
            highlight: {
                backgroundColor: '#FFF7ED',
                borderRadius: 16,
                padding: 16,
            },
        },

        bottomNav: {
            height: 64,
            backgroundColor: '#FFFFFF',
            borderColor: '#E5E7EB',
            borderWidth: 1,
            item: {
                iconSize: 24,
                activeColor: '#F97316',
                inactiveColor: '#9CA3AF',
            },
        },

        watchlistCard: {
            container: {
                marginHorizontal: 12,
                marginVertical: 6,
                padding: 12,
                borderRadius: backgroundColor: '#FFFFFF',
            },
            pricePositive: '#16A34A',
            priceNegative: '#DC2626',
            sparkline: {
                height: 24,
                colorUp: '#16A34A',
                colorDown: '#DC2626',
            },
        },

        newsCard: {
            container: {
                marginHorizontal: 12,
                marginVertical: 6,
                padding: 16,
                borderRadius: 16,
                backgroundColor: '#FFFFFF',
            },
            impactTags: {
                macro: {
                    backgroundColor: '#FEE2E2',
                    textColor: '#DC2626',
                },
                sector: {
                    backgroundColor: '#FEF9C3',
                    textColor: '#CA8A04',
                },
                company: {
                    backgroundColor: '#DCFCE7',
                    textColor: '#16A34A',
                },
            },
        },

        portfolioDonut: {
            size: 200,
            strokeWidth: 24,
            segments: {
                index: '#16A34A',
                stocks: '#F97316',
                commodities: '#CA8A04',
                bonds: '#9CA3AF',
            },
        },
    },
};