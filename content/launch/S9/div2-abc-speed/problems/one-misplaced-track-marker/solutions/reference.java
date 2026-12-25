import java.io.*;
import java.util.*;

public class Main {
    static int common(int a, int b) {
        while (b != 0) { int t = a % b; a = b; b = t; }
        return a;
    }

    // Return the largest G that fits at least n - 1 posts.
    static int largestGap(int[] x) {
        int[] a = x.clone();
        Arrays.sort(a);
        int n = a.length;
        int[] left = new int[n], right = new int[n];
        for (int i = 1; i < n; i++) left[i] = common(left[i - 1], a[i] - a[i - 1]);
        for (int i = n - 2; i >= 0; i--) right[i] = common(right[i + 1], a[i + 1] - a[i]);
        int best = 0;
        for (int i = 0; i < n; i++) {
            int g;
            if (i == 0) g = right[1];
            else if (i == n - 1) g = left[n - 2];
            else g = common(common(left[i - 1], right[i + 1]), a[i + 1] - a[i - 1]);
            best = Math.max(best, g);  // viz: drop
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] x = new int[n];
        for (int i = 0; i < n; i++) x[i] = in.nextInt();
        System.out.println(largestGap(x));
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
