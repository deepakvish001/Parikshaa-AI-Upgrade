import java.io.*;
import java.util.*;

public class Main {
    static long countPieces(String s) {
        long[] seen = {1, 0, 0};
        int r = 0;
        long total = 0;
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            r = (r + (ch - '0')) % 3;
            if (ch == '0' || ch == '5') total += seen[r];
            seen[r]++;  // viz: digit
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(countPieces(in.next()));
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
