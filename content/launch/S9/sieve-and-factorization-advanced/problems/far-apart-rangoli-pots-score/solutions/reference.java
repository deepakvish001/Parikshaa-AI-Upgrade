import java.io.*;
import java.util.*;

public class Main {
    // Return the largest gcd(a[i], a[j]) * (j - i) over pairs i < j.
    static long bestScore(int n, int[] a) {
        int top = 0;
        for (int v : a) top = Math.max(top, v);
        int[] first = new int[top + 1];
        int[] last = new int[top + 1];
        for (int d = 0; d <= top; d++) {
            first[d] = n;
            last[d] = -1;
        }
        for (int i = 0; i < n; i++) {
            if (first[a[i]] == n) first[a[i]] = i;
            last[a[i]] = i;
        }
        long best = 0;
        for (int d = 1; d <= top; d++) {
            int low = n, high = -1;
            for (int m = d; m <= top; m += d) {
                if (first[m] < low) low = first[m];
                if (last[m] > high) high = last[m];
            }
            if ((long) d * (high - low) > best) {  // viz: try
                best = (long) d * (high - low);
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bestScore(n, a));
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
