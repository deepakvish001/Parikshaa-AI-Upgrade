import java.io.*;
import java.util.*;

public class Main {
    // Return the shortest train, or an empty string if nothing is left.
    static String shortestTrain(String s) {
        int[] parts = new int[s.length() + 1];
        int top = 0;
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            int last = parts[top];  // viz: coach
            if (ch == 'a') parts[top] ^= 1;
            else if (ch == 'c') parts[top] ^= 2;
            else if (last == 0 && top > 0) top--;
            else parts[++top] = 0;
        }
        String[] names = {"", "a", "c", "ac"};
        StringBuilder out = new StringBuilder();
        for (int i = 0; i <= top; i++) {
            if (i > 0) out.append('b');
            out.append(names[parts[i]]);
        }
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String answer = shortestTrain(in.next());
        System.out.println(answer.isEmpty() ? "-" : answer);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
