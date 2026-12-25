import java.io.*;
import java.util.*;

public class Main {
    // a[0] is shelf 1. Return {shelf, count}, or {-1, -1}.
    static int[] winningShift(int d, int[] a) {
        int n = a.length, total = 0;
        for (int i = d; i < n; i++)
            if ((i / d) % 2 == 1) total ^= a[i];  // viz: odd
        if (total == 0) return new int[] {-1, -1};
        for (int i = d; i < n; i++) {
            long count;
            if ((i / d) % 2 == 1) count = (long) a[i] - (a[i] ^ total);
            else count = (long) (a[i - d] ^ total) - a[i - d];
            if (count > 0 && count <= a[i]) return new int[] {i + 1, (int) count};  // viz: test
        }
        return new int[] {-1, -1};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int d = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] move = winningShift(d, a);
        System.out.println(move[0] < 0 ? "-1" : move[0] + " " + move[1]);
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
