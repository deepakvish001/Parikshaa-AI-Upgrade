import java.io.*;
import java.util.*;

public class Main {
    // give[i] coins leave the drawer, then take[i] come in. Return the smallest start.
    static long smallestFloat(int n, int[] give, int[] take) {
        ArrayList<int[]> gain = new ArrayList<>(), loss = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            (take[i] >= give[i] ? gain : loss).add(new int[] {give[i], take[i]});
        }
        gain.sort((a, b) -> Integer.compare(a[0], b[0]));
        loss.sort((a, b) -> Integer.compare(b[1], a[1]));
        gain.addAll(loss);
        long balance = 0, start = 0;
        for (int[] p : gain) {
            start = Math.max(start, p[0] - balance);  // viz: serve
            balance += p[1] - p[0];
        }
        return start;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] give = new int[n], take = new int[n];
        for (int i = 0; i < n; i++) {
            give[i] = in.nextInt();
            take[i] = in.nextInt();
        }
        System.out.println(smallestFloat(n, give, take));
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
