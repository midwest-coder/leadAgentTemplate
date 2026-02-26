# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e4]:
    - heading "Create an account" [level=2] [ref=e6]
    - generic [ref=e7]: Cannot read properties of undefined (reading 'length')
    - generic [ref=e8]:
      - generic [ref=e9]:
        - generic [ref=e10]:
          - generic:
            - img
          - textbox "agent@brokerage.com" [ref=e11]: newagent@acme.com
        - generic [ref=e12]:
          - generic:
            - img
          - textbox "••••••••" [ref=e13]: SecurePassword123!
      - button "Sign Up" [ref=e15] [cursor=pointer]:
        - img [ref=e17]
        - text: Sign Up
    - generic [ref=e19]:
      - generic [ref=e24]: Or continue with
      - button "Continue with Google" [ref=e26] [cursor=pointer]:
        - img [ref=e27]
        - text: Continue with Google
    - button "Already have an account? Sign in" [ref=e33] [cursor=pointer]
  - alert [ref=e34]
```